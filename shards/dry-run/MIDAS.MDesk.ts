export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://midasit-kr-pr-s3-rpm-onedesk-web.s3.amazonaws.com/mdesk/latest.yml',
	},
});
