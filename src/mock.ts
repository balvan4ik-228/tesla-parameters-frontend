import type { TeslaParameterResponse } from './api/tesla-parameters.generated';

const publishedMockParameter = { creatorId: 0, status: 'опубликован', videoKey: '' } as const;

export const mockParameters: TeslaParameterResponse[] = [
  {
    ...publishedMockParameter,
    id: 1,
    parameterName: "Городской цикл с рекуперацией",
    shortDescription: "Частые разгоны и торможения на скорости до 60 км/ч. При торможении мотор работает генератором и возвращает часть энергии в батарею, поэтому средний ток вдвое ниже шоссейного.",
    currentA: 22.5,
    powerW: 9000,
    imageKey: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80",
    likesCount: 1,
  },
  {
    ...publishedMockParameter,
    id: 3,
    parameterName: "Движение по шоссе 120 км/ч",
    shortDescription: "Равномерное движение на высокой скорости. Основное сопротивление оказывает аэродинамика.",
    currentA: 45.0,
    powerW: 18000,
    imageKey: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
    likesCount: 3,
  },
  {
    ...publishedMockParameter,
    id: 7,
    parameterName: "Обогрев салона при минус 15",
    shortDescription: "Тепловой насос потребляет значительную часть энергии. Проблематично не зависит от скорости, поэтому сильно снижает запас хода в пробках.",
    currentA: 10.0,
    powerW: 4000,
    imageKey: "https://images.unsplash.com/photo-1554744512-d6c603f27c54?auto=format&fit=crop&w=800&q=80",
    likesCount: 7,
  },
  {
    ...publishedMockParameter,
    id: 9,
    parameterName: "Тестовый параметр",
    shortDescription: "У этой карточки нет картинки, чтобы проверить работу заглушки.",
    currentA: 5.0,
    powerW: 1000,
    imageKey: "",
    likesCount: 9,
  }
];
