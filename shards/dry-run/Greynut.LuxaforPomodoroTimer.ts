export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greynut.com/LuxaforPomodoroTimerApp/win/',
		regex: /><a\s*href="v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://greynut.com/LuxaforPomodoroTimerApp/win/v{version}/LuxaforPomodoroTimer-{version}.msi',
	],
});
