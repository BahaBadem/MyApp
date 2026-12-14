import React, { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useGezgin } from "../state/GezginContext";
import { Button, Heading, Label } from "./ui";
import { ServiceError } from "../services/supabase";

export default function AuthForm() {
  const { colors: c, language: lang, configured, authenticate, resendSignupEmail, t } = useGezgin();
  const [register, setRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [resendWait, setResendWait] = useState(0);
  const tr = lang === "tr";
  useEffect(() => {
    if (resendWait <= 0) return;
    const timer = setTimeout(() => setResendWait((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [resendWait]);
  async function submit() {
    if (busy) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !password || (register && (password.length < 8 || name.trim().length < 2))) {
      setMessage(tr ? "Geçerli e-posta ve parola gir. Kayıtta ad en az 2, parola en az 8 karakter olmalı." : "Enter a valid email and password. Sign-up needs a name of at least 2 and a password of at least 8 characters.");
      return;
    }
    setBusy(true); setMessage("");
    try {
      const signedIn = await authenticate(email, password, register ? name : undefined);
      setPassword("");
      if (!signedIn) {
        setMessage(tr ? "E-postandaki doğrulama bağlantısını aç, ardından buradan giriş yap." : "Open the confirmation link in your email, then sign in here.");
        setNeedsConfirmation(true); setRegister(false); setResendWait(60);
      }
    } catch (error) {
      if (error instanceof ServiceError && error.code === "email_not_confirmed") setNeedsConfirmation(true);
      setMessage(error instanceof ServiceError && error.code === "email_not_confirmed"
        ? (tr ? "Önce e-posta adresini doğrula, ardından giriş yap." : "Confirm your email before signing in.")
        : (tr ? "Giriş veya kayıt tamamlanamadı. Bilgilerini ve bağlantını kontrol et; biraz sonra tekrar dene." : "Could not sign in or sign up. Check your details and connection, then try again."));
    } finally { setBusy(false); }
  }
  async function resend() {
    if (busy || resendWait > 0) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage(tr ? "Önce geçerli e-posta adresini gir." : "Enter a valid email address first."); return;
    }
    setBusy(true); setMessage("");
    try {
      await resendSignupEmail(email);
      setMessage(tr ? "Bu adres için onay bekleyen bir kayıt varsa yeni doğrulama e-postası gönderildi. En son gelen bağlantıyı kullan." : "If this address has a pending registration, a new confirmation email has been sent. Use the latest link.");
      setResendWait(60);
    } catch (error) {
      const limited = error instanceof ServiceError && (error.status === 429 || error.code === "over_email_send_rate_limit");
      if (limited) setResendWait(60);
      setMessage(limited ? (tr ? "Yeni e-posta istemeden önce bir dakika bekle." : "Wait a minute before requesting another email.") : t.serviceError);
    } finally { setBusy(false); }
  }
  return (
    <View style={{ gap: 14 }}>
      <Heading title={tr ? (register ? "Gezgin'e Katıl" : "Hesabına Giriş Yap") : (register ? "Join Gezgin" : "Sign In")} subtitle={tr ? "Favorilerini hesabında sakla, hikâyeni yayın onayına gönder." : "Keep your favourites and submit stories for publication."} />
      {!configured ? <Text style={{ color: c.muted, lineHeight: 24 }}>{tr ? "Hesap bağlantısı henüz hazır değil. Şimdilik ana sayfayı, bölgeleri ve örnek yazıları inceleyebilirsin." : "Accounts are not connected yet. You can explore the home page, areas and sample stories."}</Text> : <>
        {register && <><Label>{t.name}</Label><TextInput accessibilityLabel={t.name} value={name} onChangeText={setName} maxLength={40} autoComplete="name" style={{ color: c.text, backgroundColor: c.surface, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: c.border }} /></>}
        <Label>{tr ? "E-posta" : "Email"}</Label>
        <TextInput accessibilityLabel={tr ? "E-posta" : "Email"} value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" maxLength={254} style={{ color: c.text, backgroundColor: c.surface, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: c.border }} />
        <Label>{tr ? "Parola" : "Password"}</Label>
        <TextInput accessibilityLabel={tr ? "Parola" : "Password"} value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" autoCorrect={false} autoComplete={register ? "new-password" : "current-password"} maxLength={128} style={{ color: c.text, backgroundColor: c.surface, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: c.border }} onSubmitEditing={() => void submit()} />
        {!!message && <Text accessibilityLiveRegion="polite" style={{ color: c.primary, lineHeight: 23 }}>{message}</Text>}
        <Button disabled={busy} title={busy ? t.working : tr ? (register ? "Kayıt Ol" : "Giriş Yap") : (register ? "Sign Up" : "Sign In")} onPress={() => void submit()} />
        {needsConfirmation && !register && <Button disabled={busy || resendWait > 0} secondary
          title={resendWait > 0 ? (tr ? `Yeniden Gönder (${resendWait} sn)` : `Resend (${resendWait}s)`) : (tr ? "Onay E-postasını Yeniden Gönder" : "Resend Confirmation Email")}
          onPress={() => void resend()} />}
        <Button disabled={busy} secondary title={tr ? (register ? "Zaten Hesabım Var" : "Yeni Hesap Oluştur") : (register ? "I Have An Account" : "Create An Account")} onPress={() => { setRegister(!register); setMessage(""); }} />
      </>}
    </View>
  );
}
