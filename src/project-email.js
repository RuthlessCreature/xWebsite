export const projectEmailAddress = "abd.yusuf.ibrahim.mustafa@gmail.com";

export function sendProjectEmail(binding, { subject, text, html, replyTo, attachments = [] }) {
  return binding.send({
    to: projectEmailAddress,
    from: { email: "inquiry@xiaodu.tech", name: "Xiaodu Project Inquiry" },
    replyTo,
    subject,
    text,
    html,
    attachments
  });
}
