# Backend

There is no server code yet, because the homepage does not need any.

The first job here will be the newsletter sign-up: receive an email address,
check it again on the server, and pass it to the email service the studio
chooses. The form is in `frontend/src/components/ui/NewsletterForm.tsx`.
Until that exists, the form tells visitors that sign-up is not connected.
