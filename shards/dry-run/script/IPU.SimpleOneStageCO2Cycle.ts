import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { text } from '../lib/fetch.ts';

// The page lists the newest release first. Its CMS stores the setup under a hash with a .crdownload extension,
// and ?dl= gives the download its real name back. The file name writes 3.02 as v302, like upstream.
export default defineShard(async () => {
	const page = await text('https://www.ipu.dk/refrigeration-software/simple-one-stage-co2');
	const {
		groups: [name, major, minor, path],
	} = match(page, /"originalFilename\\?":\\?"(SimpleOneStageCO2_v(\d)(\d+)\.exe)\\?",\\?"path\\?":\\?"(files\/[^"\\]+)/);
	return { version: `${major}.${minor}`, urls: () => [`https://cdn.sanity.io/${path}?dl=${name}`] };
});
