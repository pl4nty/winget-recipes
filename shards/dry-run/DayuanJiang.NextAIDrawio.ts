export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DayuanJiang',
		repo: 'next-ai-draw-io',
	},
	urls: [
		'https://github.com/DayuanJiang/next-ai-draw-io/releases/download/v{version}/Next.AI.Draw.io.Setup.{version}.exe',
	],
});
