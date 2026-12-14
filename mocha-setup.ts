import 'jsdom-global/register';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

Enzyme.configure({adapter: new Adapter()});

// webpack turns these imports into URLs; node would try to run the file
require.extensions['.svg'] = (module) => {
    module.exports = 'image.svg';
};
