export interface Client {
  id: string;
  firstName: string;
  surname: string;
  telephone: string;
  email: string;
  dob: string;
  gender: "male" | "female" | "non-binary" | "prefer-not-to-say";
  clientNote: string;
  marketingConsent: boolean;
}

export type CreateClientPayload = Omit<Client, "id">;
