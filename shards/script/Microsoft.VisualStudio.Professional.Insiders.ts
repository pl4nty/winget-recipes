import { defineShard } from 'anthelion';

// The Insiders channel manifest has the build version, and the bootstrapper link
// redirects to a versioned download that is used as the installer URL.
type Channel = { info: { buildVersion: string } };

export default defineShard(async () => {
	const channel: Channel = await fetch('https://aka.ms/vs/18/insiders/channel').then((response) => response.json());
	const response = await fetch('https://aka.ms/vs/18/insiders/vs_professional.exe', { method: 'HEAD', redirect: 'manual' });
	const url = response.headers.get('location');
	if (!url) throw new Error('No Visual Studio Professional Insiders bootstrapper redirect');

	return {
		version: channel.info.buildVersion,
		urls: () => [{ url, architecture: 'x64' }],
	};
});
