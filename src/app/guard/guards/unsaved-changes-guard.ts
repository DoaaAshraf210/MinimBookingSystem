import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';
import { HasUnsavedChanges } from '../../models/HasUnsavedChanges';

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  if (component && component.hasUnsavedChanges()) {
    return confirm('You have unsaved changes! Do you really want to leave this page?');
  }
  return true;
};
