export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://dl.ganttproject.biz/',
		regex: /ganttproject-(\d+(?:\.\d+)+)\/ganttproject-\d+(?:\.\d+)+\.msi/i,
	},
	urls: [
		'https://dl.ganttproject.biz/ganttproject-{version}/ganttproject-{version}.msi',
		'https://dl.ganttproject.biz/ganttproject-{version}/ganttproject-{version}.exe',
	],
});
