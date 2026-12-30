import { latestZoomVdi } from '../../scripts/shards-lib/zoomVdi';

export default defineShard({
	strategy: latestZoomVdi,
	urls: [
		'https://zoom.us/download/vdi/{data.build}/ZoomVDIUniversalPluginx64.msi?archType=x64',
		'https://zoom.us/download/vdi/{data.build}/ZoomVDIUniversalPluginARM64.msi?archType=winarm64',
	],
});
