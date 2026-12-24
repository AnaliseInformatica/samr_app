// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";

const preload = {
  get_token: () => ipcRenderer.invoke("auth:get-token"),
  set_token: (token: string) => ipcRenderer.invoke("auth:set-token", token),
  get_user: () => ipcRenderer.invoke("auth:get-user"),
  set_user: (user: string) => ipcRenderer.invoke("auth:set-user", user),
  get_api_url: () => ipcRenderer.invoke("config:get-api-url"),
};

contextBridge.exposeInMainWorld("electron", preload);

export type TPreload = typeof preload;
