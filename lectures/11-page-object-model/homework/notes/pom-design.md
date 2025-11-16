## Duplication found in lecture 10

#session-format -3
#topic-integrations - 4
#topic-scaling -4
#level-intermediate -2
#code-of-conduct 2
#materials -2
#submit-proposal -2
"thead th" - 2
"#total-count" - 2

## Repeated actions:

- Fill form fields (title, format, topic, level)
- Upload one or more files.
- Accept code of conduct.
- Submit the form.
- Verify conformation text.
- Count table rows.

## Test Intents:

- Complete a session submission and verify that confirmation details match the input.
- Validate that submission cannot be completed if fields are missing.”
- To decline/approve specific speaker.

## Proposed APIs

- SessionFormPage
  open() — navigate to registration - form.html
  fillTitle(title)
  selectFormat(format)
  selectTopics(topics)
  selectAudienceLevel(level)
  uploadFiles(filePaths)
  acceptCodeOfConduct()
  submit()
  getFieldValue(fieldName)
  isSubmitEnabled()

- SessionConfirmationPage
  getSuccessMessage()
  getSummaryFieldValue(fieldName)
  getAllSummaryData()
  isConfirmationVisible()
  backToForm()

SubmissionsTablePage

- open() — navigate to table-page.html
  getHeaders()
  findRowBySpeaker(name)
  approveSpeaker(name)
  getTotalRows()
