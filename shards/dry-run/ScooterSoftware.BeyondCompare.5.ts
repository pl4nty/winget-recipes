export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scootersoftware.com/download/v5changelog',
		regex: /<h\d+\s*id="november-\d+-\d+">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.scootersoftware.com/files/BCompare-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-de-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-fr-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-jp-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-zh-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-cs-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-es-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-ga-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-id-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-it-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-kr-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-nl-{version}.exe',
		'https://www.scootersoftware.com/files/BCompare-cn-{version}.exe',
	],
});
