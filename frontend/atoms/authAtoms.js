import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const userAtom = atomWithStorage('user', null); // stocke dans localStorage
export const authLoadingAtom = atom(false);
