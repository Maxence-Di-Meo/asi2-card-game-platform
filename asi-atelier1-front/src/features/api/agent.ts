import axios, { AxiosResponse } from "axios";
import User from "../../app/model/User";
import Card from "../../app/model/Card";
import Stats from "../../app/model/Stats";
import CardModel from "../../app/model/Card";

const axiosMono = axios.create();
axiosMono.defaults.baseURL = "http://tp.cpe.fr:8083";

const axiosRepomono = axios.create();
axiosRepomono.defaults.baseURL = "http://localhost:8086";

const axiosPrompt = axios.create();
axiosPrompt.defaults.baseURL = "http://127.0.0.1:8084";

const responseBody = <T>(response: AxiosResponse<T>) => response.data;


const requestsMono = {
  get: <T>(url: string) => axiosMono.get<T>(url).then(responseBody),
  post: <T>(url: string, body: object) =>
      axiosMono.post<T>(url, body).then(responseBody),
  put: <T>(url: string, body: object) =>
      axiosMono.put<T>(url, body).then(responseBody),
  del: <T>(url: string) => axiosMono.delete<T>(url).then(responseBody),
};

const requestsPrompt = {
  get: <T>(url: string) => axiosPrompt.get<T>(url).then(responseBody),
  post: <T>(url: string, body: object) =>
    axiosPrompt.post<T>(url, body).then(responseBody),
  put: <T>(url: string, body: object) =>
    axiosPrompt.put<T>(url, body).then(responseBody),
  del: <T>(url: string) => axiosPrompt.delete<T>(url).then(responseBody),
};

const user = {
  allUsers: () => requestsMono.get<User[]>(`/users`),
  getUser: (id: number) => requestsMono.get<User>(`/user/${id}`),
  createUser: (user: User) => requestsMono.post<User>(`/user`, user),
  authUser: ({ username, password }: { username: string; password: string }) =>
    requestsMono.post<number>(`/auth`, { username, password }),
};

const card = {
  allCards: () => requestsMono.get<Card[]>(`/cards`),
  getCard: (id: number) => requestsMono.get<Card>(`/card/${id}`),
  createCard: (card: Card) => requestsMono.post<Card>(`/card`, card),
  createStat: (bod: { url: string }) =>
    requestsPrompt.post<Stats>(`/api/card/generate`, bod),
  allmarketCards: () => requestsMono.get<CardModel[]>(`/store/cards_to_sell`),

};

const store = {
  sell: (body: { user_id: number; card_id: number }) =>
    axiosRepomono.post(`/store/sell`, body),
  buy: (body: { user_id: number; card_id: number }) =>
    axiosRepomono.post(`/store/buy`, body),
  allmarketCards: () => requestsMono.get<CardModel[]>(`/store/cards_to_sell`),
};

const agent = {
  user: user,
  card: card,
  store: store,

};

export default agent;
