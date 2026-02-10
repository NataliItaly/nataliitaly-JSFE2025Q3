import { getUser } from "./userState";
import type { User } from "./userState";

let activeDialog: string | null = localStorage.getItem('activeDialog');

export function getActiveDialog() {
  return activeDialog;
}

export function setActiveDialog(id: string | null) {
  activeDialog = id;

  if (id === null) {
    localStorage.removeItem('activeDialog');
  } else {
    localStorage.setItem('activeDialog', id);
  }
}

export interface Dialog {
  isDialog: boolean;
  currentUser: User | null;
  opponentUser: User | null;
}

const storedDialog = localStorage.getItem('dialogState');

let dialogState: Dialog = storedDialog
  ? JSON.parse(storedDialog)
  : {
      isDialog: true,
      currentUser: null,
      opponentUser: null,
    };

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