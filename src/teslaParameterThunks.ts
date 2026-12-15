import { isAxiosError } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Api } from './api/tesla-parameters.generated';
import type { PublishParameterDto } from './api/tesla-parameters.generated';
import { pagesMockOnly } from './deployment';
import { mockParameters } from './mock';
import type { RootState, TeslaCurrentRange } from './store';
import { isTeslaBackendUnavailable, teslaRequestError } from './teslaErrors';

const parametersApi = new Api({
  baseURL: window.location.origin,
  withCredentials: true,
  timeout: 6000,
}).teslaParameters;
const createTeslaThunk = createAsyncThunk.withTypes<{ state: RootState; rejectValue: string }>();

export const loadTeslaParameterGrid = createTeslaThunk(
  'teslaParameters/loadGrid',
  async (range: TeslaCurrentRange, { getState, signal, rejectWithValue }) => {
    const guest = getState().tesla.driver === null;
    if (!pagesMockOnly) {
      try {
        return (await parametersApi.listTeslaParameters(range, { signal })).data;
      } catch (error) {
        if (!guest || !isTeslaBackendUnavailable(error)) {
          return rejectWithValue(teslaRequestError(error, 'Не удалось загрузить плитку.'));
        }
      }
    }
    return mockParameters.filter(({ currentA }) =>
      currentA !== null && currentA >= range.minCurrent && currentA <= range.maxCurrent,
    );
  },
);

interface TeslaFeedQuery { id?: number; next?: boolean }

export const loadTeslaParameterFeed = createTeslaThunk(
  'teslaParameters/loadFeed',
  async ({ id, next }: TeslaFeedQuery, { getState, signal, rejectWithValue }) => {
    const guest = getState().tesla.driver === null;
    if (!pagesMockOnly) {
      try {
        return (await parametersApi.getTeslaParameterFeed({ id, next }, { signal })).data;
      } catch (error) {
        if (!guest || !isTeslaBackendUnavailable(error)) {
          return rejectWithValue(teslaRequestError(error, 'Не удалось загрузить ленту.'));
        }
      }
    }
    const parameter = id === undefined
      ? mockParameters[0]
      : next
        ? mockParameters.find((item) => item.id > id) ?? mockParameters[0]
        : mockParameters.find((item) => item.id === id);
    return parameter ?? rejectWithValue('Параметр Tesla не найден.');
  },
);

export const loadTeslaParameterDraft = createTeslaThunk(
  'teslaParameters/loadDraft',
  async (_: void, { signal, rejectWithValue }) => {
    try {
      return (await parametersApi.getTeslaParameterDraft({ signal })).data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return null;
      return rejectWithValue(teslaRequestError(error, 'Не удалось загрузить черновик.'));
    }
  },
);

interface TeslaDraftFiles { parameterName: string; image: File; video: File }
export const createTeslaParameterDraft = createTeslaThunk(
  'teslaParameters/createDraft',
  async (draft: TeslaDraftFiles, { signal, rejectWithValue }) => {
    try {
      return (await parametersApi.createTeslaParameterDraft(draft, { signal, timeout: 120000 })).data;
    } catch (error) {
      return rejectWithValue(teslaRequestError(error, 'Не удалось сохранить черновик.'));
    }
  },
);

export const publishTeslaParameter = createTeslaThunk(
  'teslaParameters/publish',
  async ({ id, values }: { id: number; values: PublishParameterDto }, { signal, rejectWithValue }) => {
    try {
      return (await parametersApi.publishTeslaParameter(id, values, { signal })).data;
    } catch (error) {
      return rejectWithValue(teslaRequestError(error, 'Не удалось опубликовать параметр.'));
    }
  },
);

export const deleteTeslaParameter = createTeslaThunk(
  'teslaParameters/delete',
  async (id: number, { signal, rejectWithValue }) => {
    try {
      await parametersApi.deleteTeslaParameter(id, { signal });
      return id;
    } catch (error) {
      return rejectWithValue(teslaRequestError(error, 'Не удалось удалить параметр.'));
    }
  },
);

export const setTeslaParameterLike = createTeslaThunk(
  'teslaParameters/setLike',
  async ({ id, value }: { id: number; value: 0 | 1 }, { signal, rejectWithValue }) => {
    try {
      return (await parametersApi.setTeslaParameterLike(id, { value }, { signal })).data;
    } catch (error) {
      return rejectWithValue(teslaRequestError(error, 'Не удалось изменить лайк.'));
    }
  },
);
