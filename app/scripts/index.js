import {injectIconSprite} from '../../app-typescript/components/IconV2';

import './helpers';
import './carousel';
import './check';
import './dropdown';
import './positioner';
import './modals';
import './switch';
import './toggleBox';
import './toggleBoxNext';
import './wizard';
import './tags';
import './lineInput';
import './searchHandler';
import './circularProgress';
import './splitter';
import './mediaQuery';

// Angular templates write their own <svg><use href="#icon-*">, so the symbols have to be in
// the document before any of them render.
injectIconSprite();
