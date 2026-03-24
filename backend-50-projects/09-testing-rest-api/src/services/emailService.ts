import { Task } from "../types";

/**
 * Sends an email notification when a task is completed.
 * In production this would call an external email API (SendGrid, SES, etc.).
 * Stubbed here so it can be mocked in tests with vi.mock().
 */
export async function sendTaskCompletionEmail(task: Task): Promise<void> {
  // Simulate external API call
  console.log(
    `[EmailService] Sending completion email for task "${task.title}" to ${task.assignee}`
  );

  // In a real app this would be:
  // await fetch('https://api.sendgrid.com/v3/mail/send', { ... })
}

/**
 * Sends an email notification when a task is assigned.
 */
export async function sendTaskAssignedEmail(
  task: Task,
  assignee: string
): Promise<void> {
  console.log(
    `[EmailService] Sending assignment email for task "${task.title}" to ${assignee}`
  );
}
