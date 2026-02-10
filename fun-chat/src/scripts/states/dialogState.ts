import { getUser } from "./userState";
import type { User } from "./userState";
//import { notify } from "./stateListeners";

let activeDialog: string = '';

export function getActiveDialog() {
  return localStorage.getItem('activeDialog');
}

export function setActiveDialog(str: string) {
  localStorage.setItem('activeDialog', str)
  activeDialog = str;
  //notify();
}

export interface Dialog {
  isDialog: boolean;
  currentUser: User | null;
  opponentUser: User | null;
}

let dialogState: Dialog = {
  isDialog: true,
  currentUser: null,
  opponentUser: null
}

export function setDialogState(params: Partial<Dialog>) {
   dialogState = {
    ...dialogState,
    ...params,
  };
  localStorage.setItem('dialogState', JSON.stringify(dialogState));
}

export function getDialogState(): Dialog {
  const raw = localStorage.getItem('dialogState');

  if (!raw) {
    return dialogState;
  }

  return JSON.parse(raw) as Dialog;
}

export function syncDialogWithUser() {
  const user = getUser();
  dialogState.currentUser = user;
}