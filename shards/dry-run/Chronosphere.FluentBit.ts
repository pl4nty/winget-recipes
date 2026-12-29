export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.fluentbit.io/manual/installation/downloads/windows',
		regex: /windows\/fluent-bit-(\d+(?:\.\d+)+)-win32\.exe/i,
	},
	urls: [
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-win32.exe',
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-win64.exe',
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-winarm64.exe',
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-win32.zip',
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-win64.zip',
		'https://packages.fluentbit.io/windows/fluent-bit-{version}-winarm64.zip',
	],
});
