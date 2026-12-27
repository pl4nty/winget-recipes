export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.vald.com/api/v2/help_center/en-au/articles/64946628907545.json',
		regex: /release-no\\?">v(\d+\.\d+\.\d+)</i,
	},
	version: '{version}.0',
	urls: [
		'https://vald-dashbord-content.s3.ap-southeast-2.amazonaws.com/scorebord/NordBord.{version}.msi',
	],
});
