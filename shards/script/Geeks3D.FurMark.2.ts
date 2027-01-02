import { defineShard } from 'anthelion';

export default defineShard(async () => {
	const page = await fetch('https://geeks3d.com/furmark/downloads/').then((response) => response.text());
	const downloads = [
		...page.matchAll(/href="\/dl\/show\/(\d+)"[^>]*>v(\d+(?:\.\d+)+) - (win(?:32|64) - \((?:zip|installer)\))<\/a>/g),
	].map(([, id, version, build]) => ({ id, version, build }));
	const latest = downloads.find(({ build }) => build === 'win64 - (installer)');
	if (!latest) throw new Error('No installer found');
	const resolve = async (id: string) => {
		const response = await fetch(`https://geeks3d.com/dl/get/${id}`, { method: 'HEAD', redirect: 'manual' });
		const location = response.headers.get('location');
		if (!location) throw new Error(`No redirect for download ${id}`);
		return location;
	};

	return {
		// The page drops trailing zeros that winget-pkgs keeps.
		version: [...latest.version.split('.'), '0', '0'].slice(0, 4).join('.'),
		// The page keeps the last win32 build after newer releases stop shipping one.
		urls: async () => {
			const urls: string[] = [];
			for (const { id } of downloads.filter(({ version }) => version === latest.version)) urls.push(await resolve(id));
			return urls;
		},
	};
});
