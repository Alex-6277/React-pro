import { compose } from '6-shared/lib';
import { withAuthContext } from './Auth';
import { withTheme } from './MUI';
import { withTanStackQuery } from './TanStackQuery';
import { withToastify } from './Toastyfy';

export const withProviders = compose(withAuthContext, withTheme, withToastify, withTanStackQuery);
