export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pr1nce-Raj',
		repo: 'LOQ_Backlit_Customizer',
	},
	urls: [
		'https://github.com/Pr1nce-Raj/LOQ_Backlit_Customizer/releases/download/v{version}/Lenovo_LOQ_Backlight_Customizer_Setup.exe',
	],
});
