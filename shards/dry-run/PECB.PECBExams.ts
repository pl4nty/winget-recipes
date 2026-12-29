export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://mypecb-public.s3.us-east-1.amazonaws.com/ExamApp/Windows/latest.yml',
	},
});
