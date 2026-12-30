import { latestZoomVdi } from '../../scripts/shards-lib/zoomVdi';

export default defineShard({
	strategy: latestZoomVdi,
	urls: ['https://zoom.us/download/vdi/{data.build}/ZoomInstallerVDI.msi?archType=x64'],
});
