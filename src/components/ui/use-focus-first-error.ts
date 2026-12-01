"use client";

import { useEffect, type RefObject } from "react";
import type { ActionState } from "@/lib/action-types";

/**
 * After a failed submit, move focus to the first field marked invalid so
 * keyboard and screen-reader users land on the problem instead of hunting
 * for it. Pair with `aria-invalid` on the inputs.
 */
export function useFocusFirstError(
  formRef: RefObject<HTMLFormElement | null>,
  state: ActionState
) {
  useEffect(() => {
    if (state.fieldErrors && Object.keys(state.fieldErrors).length > 0) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [formRef, state]);
}
