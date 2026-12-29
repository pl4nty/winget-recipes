import { link } from '../../scripts/shards-lib/fetch';

// LANCOM downloads are on Rohde & Schwarz's site. File names pad version parts with zeros (10.94.0052), the manifests do not.
function lan(name: string) {
	return defineShard({
		strategy: async () => {
			const url = await link(
				'https://rs-nc.rohde-schwarz.com/en/downloads',
				new RegExp(String.raw`\/${name}-[\d.]+-[^"\']*\.exe`),
			);
			const {
				groups: [version],
			} = Anthelion.match(url, /-(\d+(?:\.\d+)+)-/);
			return { version: `${version.replace(/(?<=^|\.)0+(?=\d)/g, '')}.0`, data: { url } };
		},
		urls: ({ data: { url } }) => [url],
	});
}

export default {
	'LANCOM.LANconfig': lan('LANconfig'),
	'LANCOM.LANmonitor': lan('LANmonitor'),
};
