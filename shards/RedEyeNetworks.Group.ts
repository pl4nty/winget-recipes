// The vendor site blocks automated clients, but its download host has a "latest" folder with a copy of the newest installer.
const logivore = (product: string, files: string[]) => {
	const base = `https://download.redeyenetworks.com/${product}/releases`;

	return defineShard({
		strategy: async () => {
			const { versions } = await Anthelion.komac.analyzeInstaller(
				`${base}/latest/${product}-win-${files[0]}.exe`,
			);
			if (!versions.product)
				throw new Error(`No product version in the latest ${product} installer`);

			return { version: versions.product };
		},
		urls: ({ version }) => files.map((file) => `${base}/${version}/${product}-win-${file}.exe`),
	});
};

export default {
	'RedEyeNetworks.Logivore': logivore('logivore', [
		'x64-setup',
		'x64-machine-setup',
		'arm64-setup',
		'arm64-machine-setup',
	]),
	'RedEyeNetworks.LogivoreForVeeam': logivore('logivore-for-veeam', [
		'x64-setup',
		'x64-machine-setup',
	]),
};
