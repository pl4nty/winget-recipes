export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.4kdownload.com/products/slideshowmaker',
		regex: /"softwareVersion":"(?<version>(?<short>\d+\.\d+\.\d+)\.\d+)"/i,
	},
	urls: [
		'https://dl.4kdownload.com/app/4kslideshowmaker_{captures.short}.msi',
		'https://dl.4kdownload.com/app/4kslideshowmaker_{captures.short}_online.exe',
		'https://dl.4kdownload.com/app/4kslideshowmaker_{captures.short}_x64.msi',
		'https://dl.4kdownload.com/app/4kslideshowmaker_{captures.short}_x64_online.exe',
	],
});
