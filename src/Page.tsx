"use server-entry";

/**
 * removing this import fixes the issue
 */
import "./client";

export function Page() {
  return <div>Hello World test</div>;
}
