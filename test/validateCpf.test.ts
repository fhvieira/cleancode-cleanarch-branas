import { validateCpf } from "../src/validateCpf";

test.each(["70950646369", "39009056309", "81345640978"])
("%s should be a valid cpf", (cpf: any) => {
    const isValid = validateCpf(cpf);
    expect(isValid).toBe(true);
});

test.each([null, undefined, "11111111111", "1111111111", "111111111111"])
("%s should not be a valid cpf", (cpf: any) => {
    const isValid = validateCpf(cpf);
    expect(isValid).toBe(false);
});