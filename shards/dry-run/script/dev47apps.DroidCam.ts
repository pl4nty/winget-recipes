import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The download button opens the exe with window.open(). The site shows browser user agents a waiting page, so use a plain fetch.
export default defineShard(async () => {
	const page = await fetch('https://www.dev47apps.com/droidcam/windows/').then((response) => response.text());
	const {
		groups: [url, version],
	} = match(page, /(https:\/\/files\.dev47apps\.net\/win\/DroidCam\.Setup\.(\d+(?:\.\d+)+)\.exe)/);
	return { version, urls: () => [url] };
});
