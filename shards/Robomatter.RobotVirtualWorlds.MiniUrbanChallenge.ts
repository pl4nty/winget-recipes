export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.robotvirtualworlds.com/',
		regex:
			/href="(?<path>files\/competition-worlds\/RVWLevelPack_MiniUrbanChallenge(?<version>\d)(?<b>\d)(?<c>\d+)\.exe)"/i,
	},
	version: '{version}.{captures.b}.{captures.c}',
	urls: ['https://www.robotvirtualworlds.com/{captures.path}'],
});
