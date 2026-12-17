import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {fn} from 'storybook/test';
import {Carousel} from './Carousel';
import {IconButton} from './IconButton';
import thumb1 from '../../examples/img/carousel-thumb--01.jpg';
import thumb2 from '../../examples/img/carousel-thumb--02.jpg';
import thumb3 from '../../examples/img/carousel-thumb--03.jpg';
import thumb4 from '../../examples/img/carousel-thumb--04.jpg';
import image1 from '../../examples/img/image_01.jpg';
import image2 from '../../examples/img/image_02.jpg';

const images = [thumb1, thumb2, thumb3, thumb4, image1, image2].map((src, index) => ({
    src,
    alt: `Gallery image ${index + 1}`,
}));

const meta = {
    title: 'Components/Composite Components/Carousel',
    component: Carousel,
    parameters: {
        storyWrapper: 'sd-stories-max-w-lg',
        docs: {
            description: {
                component:
                    'A strip of image thumbnails, a page at a time, with arrows and page dots. ' +
                    'A `title` adds a header with an image count badge; `description` adds a footer.',
            },
        },
    },
    tags: ['autodocs'],
    // An explicit spy: PrimeReact calls onPageChange while updating, where the implicit action throws.
    args: {onPageChange: fn()},
    argTypes: {
        images: {control: false},
        headerMeta: {control: false},
        responsiveOptions: {control: false},
        imageCount: {
            description: 'Total for the count badge when the gallery holds more images than `images`.',
            table: {defaultValue: {summary: 'images.length'}},
        },
        theme: {
            control: 'inline-radio',
            options: ['light', 'dark'],
            table: {defaultValue: {summary: 'light'}},
        },
        numVisible: {table: {defaultValue: {summary: '1'}}},
        numScroll: {table: {defaultValue: {summary: '1'}}},
        page: {table: {defaultValue: {summary: '0'}}},
        circular: {table: {defaultValue: {summary: 'false'}}},
    },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    args: {
        images,
        numVisible: 3,
        numScroll: 3,
    },
};

export const Basic: Story = {
    args: {images},
    parameters: {
        docs: {description: {story: 'Only `images` is required. One image shows at a time.'}},
    },
};

export const Full: Story = {
    args: {
        images,
        title: 'Mountain bike championships gallery',
        imageCount: 24,
        description:
            'Riders on the final descent of the downhill race. The full gallery holds 24 images; six are shown here.',
        headerMeta: (
            <>
                <time>Today, 08 April 14:25</time>
                <IconButton icon="trash" ariaValue="Remove" onClick={() => undefined} />
            </>
        ),
        numVisible: 3,
        numScroll: 3,
    },
    parameters: {
        docs: {
            description: {
                story: '`title`, `imageCount`, `description` and `headerMeta`, which shows at the end of the header.',
            },
        },
    },
};

export const Dark: Story = {
    args: {
        ...Full.args,
        images,
        theme: 'dark',
    },
};

export const Responsive: Story = {
    args: {
        images,
        numVisible: 4,
        numScroll: 4,
        responsiveOptions: [
            {breakpoint: '1024px', numVisible: 3, numScroll: 3},
            {breakpoint: '600px', numVisible: 2, numScroll: 2},
        ],
    },
    parameters: {
        docs: {
            description: {
                story:
                    '`responsiveOptions` changes how many images show below each `breakpoint` (viewport width): ' +
                    'here 4, 3 below 1024px and 2 below 600px.',
            },
        },
    },
};

export const ControlledPage: Story = {
    args: {
        images,
        numVisible: 2,
        numScroll: 2,
        page: 1,
    },
    render: function Render(args) {
        const [page, setPage] = React.useState(args.page ?? 0);

        return (
            <Carousel
                {...args}
                page={page}
                onPageChange={(event) => {
                    setPage(event.page);
                    args.onPageChange?.(event);
                }}
            />
        );
    },
    parameters: {
        docs: {
            description: {
                story:
                    'With both `page` and `onPageChange` the parent holds the page: this one opens on the second ' +
                    'page and stores each change. With `page` alone, it only sets the first page.',
            },
        },
    },
};

export const Circular: Story = {
    args: {
        images,
        numVisible: 3,
        numScroll: 3,
        circular: true,
    },
    parameters: {
        docs: {description: {story: 'The arrows wrap from the last page to the first, and back.'}},
    },
};

export const Autoplay: Story = {
    args: {
        images,
        numVisible: 2,
        numScroll: 2,
        autoplayInterval: 3000,
    },
    parameters: {
        docs: {description: {story: 'Pages forward every 3 seconds and wraps around after the last page.'}},
    },
};
