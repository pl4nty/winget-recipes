export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://aka.ms/download-jdk/microsoft-jdk-17-windows-x64.msi',
			'https://aka.ms/download-jdk/microsoft-jdk-17-windows-aarch64.msi',
		],
		regex: /microsoft-jdk-(17(?:\.\d+)+)(?:-\d+)?-windows/i,
	},
	version: {
		source: 'display',
	},
});
