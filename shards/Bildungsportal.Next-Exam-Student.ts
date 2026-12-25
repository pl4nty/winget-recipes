export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'Bildungsportal',
		repo: 'next-exam',
		method: 'api-sort',
		assetRegex: /^(?:Next\-Exam\-Student_\d+\.\d+\.\d+\.\d+_\d+_x64\.msi)$/i,
	},
});
