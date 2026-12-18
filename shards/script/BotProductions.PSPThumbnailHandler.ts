import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

export default defineShard(async () => {
	const url = 'https://www.botproductions.com/pspthumb/v2/pthsetup.exe';
	const resource = new TextDecoder('utf-16le').decode(await fetch(url).then((response) => response.arrayBuffer()));
	const {
		groups: [fileVersion],
	} = match(resource, /FileVersion\0+(\d+(?:\.\d+)+)/);

	return {
		version: fileVersion.replace(/\.0$/, ''),
		urls: () => [
			{ url, architecture: 'x86' },
			{ url: 'https://www.botproductions.com/pspthumb/v2/x64/pthsetup.exe', architecture: 'x64' },
		],
	};
});
