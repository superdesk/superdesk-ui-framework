import * as React from 'react';
import {Carousel as PrimeCarousel} from '@superdesk/primereact/carousel';
import {Badge} from './Badge';

interface IImage {
    src: string;
    alt?: string;
}

interface IProps {
    images: Array<IImage>;
    title?: string;
    description?: string;
    /** total number of images in the gallery, fallback to images.length */
    imageCount?: number;
    /** header metadata section */
    headerMeta?: JSX.Element;
    id?: string;
    className?: string;
    theme?: string;
    numVisible?: number;
    numScroll?: number;
    /** Index of the page to show. Changing it moves the carousel there. */
    page?: number;
    /** Wraps around from the last page to the first and back. */
    circular?: boolean;
    /** Pages forward on its own every this many milliseconds. Also turns on `circular`. */
    autoplayInterval?: number;
    responsiveOptions?: Array<IPropsResponsive>;
    /**
     * Called with the new page. Pass `page` with it to control the page; without `page` the carousel keeps it.
     * Not called when `circular` or `autoplayInterval` is set.
     */
    onPageChange?(e: {page: number}): void;
}

interface IPropsResponsive {
    breakpoint: string;
    numVisible: number;
    numScroll: number;
}

interface IState {
    page: number;
}

export class Carousel extends React.PureComponent<IProps, IState> {
    // PrimeReact's instance, for `changePosition`, which its types leave out.
    private carouselRef = React.createRef<any>();
    private positionTimeout?: number;

    constructor(props: IProps) {
        super(props);

        this.state = {page: props.page ?? 0};
        this.handlePageChange = this.handlePageChange.bind(this);
    }

    // PrimeReact works out a circular carousel's start position, and starts autoplay, only on an
    // update, and then does not move the strip there: it would open on a copy of the last page.
    componentDidMount() {
        if (this.props.circular || this.props.autoplayInterval) {
            this.forceUpdate(() => {
                this.positionTimeout = window.setTimeout(() => {
                    const carousel = this.carouselRef.current;

                    carousel?.changePosition(carousel.state.totalShiftedItems);
                });
            });
        }
    }

    componentWillUnmount() {
        window.clearTimeout(this.positionTimeout);
    }

    // PrimeReact reads the page from its `page` prop once `onPageChange` is set, so keep it here
    // unless the parent passes `page`. Its wrap-around reads its own page state, so a circular
    // carousel is left to keep the page itself. PrimeReact reports a page again when `page` changes
    // to it, so a page that is already current is skipped.
    handlePageChange(event: {page: number}) {
        if (event.page === (this.props.page ?? this.state.page)) {
            return;
        }

        if (this.props.page == null) {
            this.setState({page: event.page});
        }

        this.props.onPageChange?.(event);
    }

    render() {
        const reportsPage = this.props.onPageChange != null && !this.props.circular && !this.props.autoplayInterval;
        const header = (
            <div className="sd-thumb-carousel__header">
                {this.props.title && (
                    <>
                        <h4 className="sd-thumb-carousel__heading">{this.props.title}</h4>
                        <Badge text={'' + (this.props.imageCount || this.props.images.length)} type="light" />
                    </>
                )}
                {this.props.headerMeta && (
                    <div className="sd-thumb-carousel__header-block--r">{this.props.headerMeta}</div>
                )}
            </div>
        );

        const footer = this.props.description ? (
            <div className="sd-thumb-carousel__description">{this.props.description}</div>
        ) : null;

        const itemTemplate = (props: IImage) => (
            <div className="sd-thumb-carousel__item">
                <div className="sd-thumb-carousel__item-inner">
                    <img src={props.src} alt={props.alt} />
                </div>
            </div>
        );

        return (
            <div data-theme={this.props.theme !== 'dark' ? null : 'dark-ui'} className={this.props.className}>
                <PrimeCarousel
                    ref={this.carouselRef}
                    id={this.props.id}
                    value={this.props.images}
                    numVisible={this.props.numVisible}
                    numScroll={this.props.numScroll}
                    responsiveOptions={this.props.responsiveOptions}
                    itemTemplate={itemTemplate}
                    header={header}
                    footer={footer}
                    indicatorsContentClassName="sd-thumb-carousel__indicators"
                    page={reportsPage ? (this.props.page ?? this.state.page) : this.props.page}
                    circular={this.props.circular}
                    autoplayInterval={this.props.autoplayInterval}
                    onPageChange={reportsPage ? this.handlePageChange : undefined}
                />
            </div>
        );
    }
}
