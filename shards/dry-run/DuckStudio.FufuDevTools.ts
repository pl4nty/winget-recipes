export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'Fufu_Dev_Tools',
	},
	urls: [
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Dev_Tools_Setup_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Dev_Tools_Setup_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Dev_Tools_Setup_{version}.exe',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Dev_Tools_Setup_{version}.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Dev_Tools_Setup_{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Tools_Dev_Tools_{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Tools_Dev_Tools_{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Tools_Dev_Tools_{version}.zip',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Tools_Dev_Tools_{version}.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Fufu_Dev_Tools/releases/download/{version}/Fufu_Tools_Dev_Tools_{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
