import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The API of www.deepcool.com/downloadpage returns the global and the China download, which upstream both lists.
export default defineShard(async () => {
	const { data } = (await fetch('https://downloads.deepcool.com/official/software/official/download-path?version=latest&name=deep-creative').then((response) =>
		response.json(),
	)) as { data: { content: { external: string; internal: string } } };
	const { external, internal } = data.content;
	const {
		groups: [version],
	} = match(external, /\/DeepCool-(\d+(?:\.\d+)+)-setup\.exe$/);
	return { version, urls: () => [external, internal] };
});
