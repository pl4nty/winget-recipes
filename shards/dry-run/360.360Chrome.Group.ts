export default {
	'360.360Chrome': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://browser.360.cn/ee/',
			regex:
				/href="https:\/\/sedl\.360tpcdn\.com\/cse\/360cse_(\d+(?:\.\d+)+)\.exe"\s+id="loadnew"/i,
		},
		urls: ['https://sedl.360tpcdn.com/cse/360cse_{version}.exe'],
	}),
	'360.360Chrome.X': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://browser.360.cn/browser_download_link.js',
			regex: /EEX:\s*'(?<url>[^']*_(?<version>\d+(?:\.\d+){3})[_.][^']*)'/i,
		},
		urls: ['{captures.url}'],
	}),
};
