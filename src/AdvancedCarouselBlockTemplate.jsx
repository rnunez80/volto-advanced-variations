import React, { useMemo, useRef, useState } from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import { Icon } from '@plone/volto/components';
import { flattenToAppURL } from '@plone/volto/helpers';
import { isInternalURL } from '@plone/volto/helpers/Url/Url';
import leftKeySVG from '@plone/volto/icons/left-key.svg';
import rightKeySVG from '@plone/volto/icons/right-key.svg';
import playSVG from '@plone/volto/icons/play.svg';
import pauseSVG from '@plone/volto/icons/pause.svg';
import CommonItemRenderer from './CommonItemRenderer';
import processItemsForRecurrence from './processItemsForRecurrence';
import PropTypes from 'prop-types'; // Import PropTypes
import './Advanced.css'; // Import the CSS file
import { FadeInSection } from './sharedUtils';

const CarouselPrevArrow = ({ className = '', style, onClick }) => {
  const isDisabled = className.includes('slick-disabled');
  return (
    <button
      type="button"
      className={`${className} yc-carousel-btn`.trim()}
      style={style}
      onClick={onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label="Previous slide"
      title="Previous slide"
    >
      <span className="yc-carousel-btn-icon" aria-hidden="true">
        <Icon name={leftKeySVG} size="24px" />
      </span>
    </button>
  );
};

const CarouselNextArrow = ({ className = '', style, onClick }) => {
  const isDisabled = className.includes('slick-disabled');
  return (
    <button
      type="button"
      className={`${className} yc-carousel-btn`.trim()}
      style={style}
      onClick={onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label="Next slide"
      title="Next slide"
    >
      <span className="yc-carousel-btn-icon" aria-hidden="true">
        <Icon name={rightKeySVG} size="24px" />
      </span>
    </button>
  );
};

const useSliderControls = () => {
  const sliderRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (isPlaying) {
      sliderRef.current?.slickPause();
    } else {
      sliderRef.current?.slickPlay();
    }
    setIsPlaying(!isPlaying);
  };

  return { sliderRef, isPlaying, togglePlay };
};

const AdvancedCarouselBlockTemplate = ({
  items = [],
  moreLinkText,
  moreLinkUrl,
  header,
  headerUrl,
  headerTag: HeaderTag = 'p', // Default header tag
  isEditMode,
  imageSide,
  imageWidth,
  howManyColumns,
  effectiveDate,
  expirationDate,
  titleTag,
  showTitle,
  showDescription,
  eventDate,
  eventLocation,
  eventTime,
  slidesToScroll: slidesToScroll = 1,
  autoPlay: autoPlay = true,
  autoplaySpeed: autoplaySpeed = 5,
  eventCard,
  quote,
  showRecurrence,
  fetchPriority,
  creatorauthor,
  readMore,
  enableAnimation,
}) => {
  const { sliderRef, isPlaying, togglePlay } = useSliderControls();

  // Preprocess items for recurrence
  const processedItems = useMemo(() => {
    const safeItems = Array.isArray(items) ? items : [];
    return showRecurrence
      ? processItemsForRecurrence(safeItems)
      : safeItems.map((item) => ({
          ...item,
          url: flattenToAppURL(item['@id']),
        }));
  }, [items, showRecurrence]);

  const getLink = (url, text) => {
    if (!url) return null;
    return isInternalURL(url) ? (
      <Link to={flattenToAppURL(url)}>{text || url}</Link>
    ) : (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {text || url}
      </a>
    );
  };

  const moreLink = getLink(moreLinkUrl?.[0]?.['@id'], moreLinkText);
  const headerLink = getLink(headerUrl?.[0]?.['@id'], header);

  if (!processedItems || processedItems.length === 0) {
    return isEditMode ? (
      <div className="advancedView advancedSlider">
        {headerLink && (
          <HeaderTag className="listing-header">{headerLink}</HeaderTag>
        )}
        <div className="ui message info">
          <p>No items found for this listing.</p>
        </div>
      </div>
    ) : null;
  }

  return (
    <div className="advancedView advancedSlider">
      {headerLink && (
        <HeaderTag className="listing-header">{headerLink}</HeaderTag>
      )}

      <Slider
        ref={sliderRef}
        className={`column${howManyColumns}`}
        dots
        dotsClass="yc-carousel-controls-bar"
        infinite
        lazyLoad
        speed={500}
        slidesToShow={howManyColumns || 1}
        slidesToScroll={slidesToScroll || 1}
        autoplay={autoPlay}
        autoplaySpeed={autoplaySpeed * 1000}
        pauseOnHover={false}
        arrows={false}
        appendDots={(dots) => {
          const isSinglePage = !Array.isArray(dots) || dots.length <= 1;
          return (
            <div className="yc-carousel-controls-bar">
              <CarouselPrevArrow
                className={`slick-arrow slick-prev${
                  isSinglePage ? ' slick-disabled' : ''
                }`}
                onClick={() => sliderRef.current?.slickPrev()}
              />
              <div className="slick-dots-container">
                <button
                  type="button"
                  className="ui circular button playpause yc-carousel-play-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
                  aria-pressed={Boolean(isPlaying)}
                  title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
                >
                  <span className="yc-carousel-btn-icon" aria-hidden="true">
                    <Icon name={isPlaying ? pauseSVG : playSVG} size="16px" />
                  </span>
                </button>
                <ul className="slick-dots">{dots}</ul>
              </div>
              <CarouselNextArrow
                className={`slick-arrow slick-next${
                  isSinglePage ? ' slick-disabled' : ''
                }`}
                onClick={() => sliderRef.current?.slickNext()}
              />
            </div>
          );
        }}
        responsive={
          howManyColumns >= 3
            ? [
                { breakpoint: 1169, settings: { slidesToShow: 3 } },
                {
                  breakpoint: 991,
                  settings: { slidesToShow: 2, slidesToScroll: 1 },
                },
                {
                  breakpoint: 767,
                  settings: { slidesToShow: 1, slidesToScroll: 1 },
                },
              ]
            : [
                {
                  breakpoint: 767,
                  settings: { slidesToShow: 1, slidesToScroll: 1 },
                },
              ]
        }
      >
        {processedItems.map((item, index) => (
          <div key={item['@id']}>
            {enableAnimation ? (
              <FadeInSection delay={(index % (howManyColumns || 1)) * 100}>
                <CommonItemRenderer
                  items={[item]}
                  showRecurrence={showRecurrence}
                  quote={quote}
                  showTitle={showTitle}
                  eventCard={eventCard}
                  titleTag={titleTag}
                  eventDate={eventDate}
                  eventTime={eventTime}
                  eventLocation={eventLocation}
                  showDescription={showDescription}
                  effectiveDate={effectiveDate}
                  expirationDate={expirationDate}
                  isEditMode={isEditMode}
                  imageSide={imageSide}
                  imageWidth={imageWidth}
                  howManyColumns={howManyColumns}
                  fetchPriority={fetchPriority}
                  creatorauthor={creatorauthor}
                  readMore={readMore}
                />
              </FadeInSection>
            ) : (
              <CommonItemRenderer
                items={[item]}
                showRecurrence={showRecurrence}
                quote={quote}
                showTitle={showTitle}
                eventCard={eventCard}
                titleTag={titleTag}
                eventDate={eventDate}
                eventTime={eventTime}
                eventLocation={eventLocation}
                showDescription={showDescription}
                effectiveDate={effectiveDate}
                expirationDate={expirationDate}
                isEditMode={isEditMode}
                imageSide={imageSide}
                imageWidth={imageWidth}
                howManyColumns={howManyColumns}
                fetchPriority={fetchPriority}
                creatorauthor={creatorauthor}
                readMore={readMore}
              />
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
};

AdvancedCarouselBlockTemplate.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
  moreLinkText: PropTypes.string,
  moreLinkUrl: PropTypes.array,
  header: PropTypes.string,
  headerUrl: PropTypes.array,
  headerTag: PropTypes.string,
  isEditMode: PropTypes.bool,
  imageSide: PropTypes.string,
  imageWidth: PropTypes.number,
  howManyColumns: PropTypes.number,
  effectiveDate: PropTypes.bool,
  expirationDate: PropTypes.bool,
  titleTag: PropTypes.string,
  showTitle: PropTypes.bool,
  showDescription: PropTypes.bool,
  eventDate: PropTypes.bool,
  eventLocation: PropTypes.bool,
  eventTime: PropTypes.bool,
  slidesToScroll: PropTypes.number,
  autoPlay: PropTypes.bool,
  autoplaySpeed: PropTypes.number,
  eventCard: PropTypes.bool,
  quote: PropTypes.bool,
  showRecurrence: PropTypes.bool,
  fetchPriority: PropTypes.string,
  creatorauthor: PropTypes.bool,
  readMore: PropTypes.bool,
  enableAnimation: PropTypes.bool,
};

export default React.memo(AdvancedCarouselBlockTemplate);
