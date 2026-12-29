const base = 'https://www.botproductions.com/pspthumb/v2';

export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(`${base}/pthsetup.exe`);
		if (!versions.file) throw new Error('No file version in pthsetup.exe');

		return { version: versions.file.replace(/\.0$/, '') };
	},
	urls: [
		{ url: `${base}/pthsetup.exe`, overrides: { Architecture: 'x86' } },
		{ url: `${base}/x64/pthsetup.exe`, overrides: { Architecture: 'x64' } },
	],
});
