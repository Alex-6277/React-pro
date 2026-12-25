import { compose } from '6-shared/lib';
import { withAuthContext } from './Auth';
import { withTheme } from './MUI';
import { withToastify } from './Toastyfy';
import { withTanStackQuery } from "./TanStackQuery";

export const withProviders = compose(withAuthContext, withTheme, withToastify, withTanStackQuery);
