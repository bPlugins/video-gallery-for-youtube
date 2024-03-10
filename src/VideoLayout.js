

import Default from './Components/Default';
import Playlist from './Components/Playlist';

const VideoLayout = ({ attributes, videos, callVideos }) => {

    const { columns, layout, configure } = attributes;
    const { perPage } = configure;

    return <><div className={`videoGallery ${layout} columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}>
        {(layout === 'default' || layout === "grid-details") && <Default attributes={attributes} videos={videos} />}
        {layout === "playlist" && <Playlist attributes={attributes} videos={videos} perPage={perPage} callVideos={callVideos} />}
    </div>
        {/* {(layout !== "playlist" && perPage <= videos.length) && (<LoadMore callVideos={callVideos} />)} */}
    </>
}
export default VideoLayout;