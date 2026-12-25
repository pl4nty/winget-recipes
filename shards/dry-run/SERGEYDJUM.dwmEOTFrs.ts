export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SERGEYDJUM',
		repo: 'dwm_eotf_rs',
	},
	urls: ['https://github.com/SERGEYDJUM/dwm_eotf_rs/releases/download/v{version}/dwm_eotf_rs.exe'],
});
