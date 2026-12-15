/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface TeslaParameterResponse {
  id: number;
  parameterName: string;
  shortDescription: string | null;
  status: "черновик" | "опубликован" | "удален";
  creatorId: number;
  imageKey: string;
  videoKey: string;
  currentA: number | null;
  powerW: number | null;
  likesCount?: number;
  isOwner?: boolean;
  isLiked?: boolean;
}

export interface PublishParameterDto {
  /** @maxLength 1000 */
  shortDescription: string;
  /** @min 0 */
  currentA: number;
  /** @min 0 */
  powerW: number;
}

export interface DeleteTeslaParameterResponse {
  /** @example "deleted" */
  status: string;
}

export interface TeslaParameterLikeBody {
  value: 0 | 1;
}

export type RegisterDriverDto = object;

export type LoginDriverDto = object;

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Tesla Parameters API
 * @version 1.0
 * @contact
 *
 * Веб-сервис для расчёта остатка заряда Tesla Model S. Сессии в Redis и HttpOnly cookie.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  teslaParameters = {
    /**
     * No description
     *
     * @tags TeslaParameters
     * @name ListTeslaParameters
     * @summary Список опубликованных параметров с фильтрацией по силе тока
     * @request GET:/api/parameters
     */
    listTeslaParameters: (
      query?: {
        minCurrent?: number;
        maxCurrent?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<TeslaParameterResponse[], any>({
        path: `/api/parameters`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name CreateTeslaParameterDraft
     * @summary Создать черновик с загрузкой фото и видео в MinIO
     * @request POST:/api/parameters
     * @secure
     */
    createTeslaParameterDraft: (
      data: {
        /** @example "Поездка в Москву" */
        parameterName: string;
        /** @format binary */
        image?: File;
        /** @format binary */
        video?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<TeslaParameterResponse, any>({
        path: `/api/parameters`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name GetTeslaParameterFeed
     * @summary Лента: первая, по ID или следующая карточка
     * @request GET:/api/parameters/feed
     */
    getTeslaParameterFeed: (
      query?: {
        id?: number;
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TeslaParameterResponse, any>({
        path: `/api/parameters/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name GetTeslaParameterDraft
     * @summary Получить текущий черновик пользователя
     * @request GET:/api/parameters/draft
     * @secure
     */
    getTeslaParameterDraft: (params: RequestParams = {}) =>
      this.request<TeslaParameterResponse, any>({
        path: `/api/parameters/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name PublishTeslaParameter
     * @summary Опубликовать черновик
     * @request PUT:/api/parameters/{id}/publish
     * @secure
     */
    publishTeslaParameter: (
      id: number,
      data: PublishParameterDto,
      params: RequestParams = {},
    ) =>
      this.request<TeslaParameterResponse, any>({
        path: `/api/parameters/${id}/publish`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name DeleteTeslaParameter
     * @summary Мягкое удаление параметра (soft delete)
     * @request DELETE:/api/parameters/{id}
     * @secure
     */
    deleteTeslaParameter: (id: number, params: RequestParams = {}) =>
      this.request<DeleteTeslaParameterResponse, any>({
        path: `/api/parameters/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags TeslaParameters
     * @name SetTeslaParameterLike
     * @summary Поставить (1) или снять (0) лайк
     * @request POST:/api/parameters/{id}/like
     * @secure
     */
    setTeslaParameterLike: (
      id: number,
      data: TeslaParameterLikeBody,
      params: RequestParams = {},
    ) =>
      this.request<TeslaParameterResponse, any>({
        path: `/api/parameters/${id}/like`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
}
