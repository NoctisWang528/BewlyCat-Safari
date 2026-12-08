import type { API_COLLECTION } from '~/background/messageListeners/api'
import { isSearchResultApiMethod } from '~/constants/searchApi'
import { settings } from '~/logic'
import { clearApiFailureIfSucceeded, recordBackgroundUnavailable } from '~/utils/apiDiagnostics'
import {
  applyBilibiliTranslatedTitles,
  getBilibiliLocaleRequestParam,
} from '~/utils/bilibiliLocale'
import { sendAbortableApiMessage, sendMessage } from '~/utils/messaging'
import { isPageWatchLaterMethod, requestPageWatchLater } from '~/utils/pageWatchLater'

export interface ApiRequestOptions {
  signal?: AbortSignal
}

const SEARCH_QUERY_ID_CHARACTERS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const searchQueryIds = new Map<string, string>()

function createSearchQueryId(): string {
  return Array.from({ length: 32 }, () => {
    const index = Math.floor(Math.random() * SEARCH_QUERY_ID_CHARACTERS.length)
    return SEARCH_QUERY_ID_CHARACTERS[index]
  }).join('')
}

function getSearchQueryId(method: string, options?: object): string {
  const keyword = String((options as Record<string, unknown> | undefined)?.keyword ?? '')
  const cacheKey = `${method}:${keyword}`
  const cached = searchQueryIds.get(cacheKey)
  if (cached) return cached

  if (searchQueryIds.size >= 100) searchQueryIds.clear()

  const id = createSearchQueryId()
  searchQueryIds.set(cacheKey, id)
  return id
}

type CamelCase<S extends string> = S extends `${infer P1}_${infer P2}${infer P3}`
  ? `${Lowercase<P1>}${Uppercase<P2>}${CamelCase<P3>}`
  : Lowercase<S>

type APIEndpointMethod<E> = E extends { _fetch: { method: infer M extends string } } ? M : never
type APIEndpointParams<E> = E extends { params?: infer P } ? P : unknown
type APIEndpointBody<E> = E extends { _fetch: { body?: infer B } } ? B : unknown

type APIFunction<T = typeof API_COLLECTION> = {
  [K in keyof T as CamelCase<string & K>]: {
    [P in keyof T[K]]: T[K][P] extends (...args: any[]) => any
      ? T[K][P]
      : Lowercase<APIEndpointMethod<T[K][P]>> extends 'get'
        ? (
            options?: Partial<APIEndpointParams<T[K][P]>>,
            request?: ApiRequestOptions,
          ) => Promise<any>
        : (options?: Partial<APIEndpointParams<T[K][P]> & APIEndpointBody<T[K][P]>>) => Promise<any>
  }
}

// oxlint-disable-next-line typescript/no-unsafe-declaration-merging
export interface APIClient extends APIFunction<typeof API_COLLECTION> {}

export function shouldUsePageWatchLater(
  namespace: PropertyKey,
  method: PropertyKey,
  isSafari: boolean,
): method is 'saveToWatchLater' | 'removeFromWatchLater' {
  return isSafari && namespace === 'watchlater' && isPageWatchLaterMethod(method)
}

function assertApiResponse(value: unknown, namespace: string | symbol, method: string | symbol) {
  if (!value || typeof value !== 'object') {
    const error = new Error(
      `Invalid API response from ${String(namespace)}.${String(method)}: response is ${value}`,
    )
    ;(error as any).code = 'ERR_INVALID_API_RESPONSE'
    throw error
  }

  if (!('code' in value)) {
    const error = new Error(
      `Invalid API response from ${String(namespace)}.${String(method)}: missing code`,
    )
    ;(error as any).code = 'ERR_INVALID_API_RESPONSE'
    ;(error as any).response = value
    throw error
  }

  return value
}

export class APIClient {
  private readonly cache = new Map<string | symbol, any>()

  constructor(useSafariPageWatchLater = Boolean(process.env.SAFARI)) {
    // @ts-expect-error ignore
    return new Proxy(
      {},
      {
        get: (_, namespace) => {
          // namespace
          if (this.cache.has(namespace)) {
            return this.cache.get(namespace)
          } else {
            const api = new Proxy(
              {},
              {
                get(_, p) {
                  return (options?: object, request?: ApiRequestOptions) => {
                    if (shouldUsePageWatchLater(namespace, p, useSafariPageWatchLater)) {
                      return requestPageWatchLater(
                        p,
                        options as Record<string, unknown> | undefined,
                      ).then((response) => assertApiResponse(response, namespace, p))
                    }

                    const isSearchResultRequest =
                      namespace === 'search' && typeof p === 'string' && isSearchResultApiMethod(p)
                    const requestOptions = isSearchResultRequest
                      ? { qv_id: getSearchQueryId(p, options), ...options }
                      : options

                    const message: Record<string, any> = {
                      contentScriptQuery: p as string,
                      ...requestOptions,
                    }

                    // 去个性化搜索仍经后台获取匿名 WBI key 并签名，只省略 Cookie。
                    if (isSearchResultRequest && settings.value.depersonalizeSearchResults)
                      message.bewlyNoCookie = true

                    // 后台无法得知页面语言，由这里传入；同时参与响应缓存键，避免不同语言共用缓存。
                    const locale = getBilibiliLocaleRequestParam()
                    if (locale) message.bewlyLocale = locale

                    const response = (
                      request?.signal
                        ? sendAbortableApiMessage(p as string, message, request.signal)
                        : sendMessage(p as string, message)
                    )
                      .then((result) => {
                        clearApiFailureIfSucceeded(p as string, result)
                        return result
                      })
                      .catch((error) => {
                        recordBackgroundUnavailable(p as string, requestOptions, error)
                        throw error
                      })
                    const validatedResponse = response.then((value) =>
                      assertApiResponse(value, namespace, p),
                    )
                    return locale
                      ? validatedResponse.then(applyBilibiliTranslatedTitles)
                      : validatedResponse
                  }
                },
              },
            )
            this.cache.set(namespace, api)
            return api
          }
        },
      },
    )
  }
}

const api = new APIClient()

export default api
