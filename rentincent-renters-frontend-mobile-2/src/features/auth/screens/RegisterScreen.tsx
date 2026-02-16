import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/types/navigation';
import { Screen } from '@components/layout/Screen';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { useRegister } from '@hooks/mutations/useRegister';
import { getEmailError, getPasswordError, validateRequired, validateNumber } from '@utils/validation';
import { colors, spacing, typography } from '@config/theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [monthlyRent, setMonthlyRent] = useState('');
  const [landlordName, setLandlordName] = useState('');
  const [landlordEmail, setLandlordEmail] = useState('');
  const [landlordMobile, setLandlordMobile] = useState('');

  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const registerMutation = useRegister();

  const handleRegister = () => {
    // Validate all inputs
    const newErrors = {
      email: getEmailError(email),
      password: getPasswordError(password),
      name: validateRequired(name, 'Name'),
      address: validateRequired(address, 'Address'),
      monthlyRent: validateNumber(monthlyRent, 'Monthly rent'),
      landlordName: validateRequired(landlordName, 'Landlord name'),
      landlordEmail: getEmailError(landlordEmail) || validateRequired(landlordEmail, 'Landlord email'),
    };

    setErrors(newErrors);

    // Check if there are any errors
    if (Object.values(newErrors).some((error) => error !== null)) {
      return;
    }

    // Attempt registration
    registerMutation.mutate(
      {
        email,
        password,
        name,
        address,
        monthlyRent: Number(monthlyRent),
        landlordName,
        landlordEmail,
        landlordMobile: landlordMobile || undefined,
      },
      {
        onError: (error: any) => {
          Alert.alert('Registration Failed', error.message || 'Please try again');
        },
      }
    );
  };

  return (
    <Screen scrollable>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join RentIncent and start earning rewards</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Your Details</Text>
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            error={errors.name}
          />

          <Input
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
          />

          <Input
            label="Password"
            placeholder="At least 6 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            error={errors.password}
          />

          <Text style={[styles.sectionTitle, { marginTop: spacing(3) }]}>Rental Details</Text>
          <Input
            label="Address"
            placeholder="123 Main St, London"
            value={address}
            onChangeText={setAddress}
            autoCapitalize="words"
            error={errors.address}
          />

          <Input
            label="Monthly Rent (£)"
            placeholder="1500"
            value={monthlyRent}
            onChangeText={setMonthlyRent}
            keyboardType="numeric"
            error={errors.monthlyRent}
          />

          <Text style={[styles.sectionTitle, { marginTop: spacing(3) }]}>Landlord Details</Text>
          <Input
            label="Landlord Name"
            placeholder="Jane Smith"
            value={landlordName}
            onChangeText={setLandlordName}
            autoCapitalize="words"
            error={errors.landlordName}
          />

          <Input
            label="Landlord Email"
            placeholder="landlord@email.com"
            value={landlordEmail}
            onChangeText={setLandlordEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.landlordEmail}
          />

          <Input
            label="Landlord Mobile (Optional)"
            placeholder="+44 7700 900000"
            value={landlordMobile}
            onChangeText={setLandlordMobile}
            keyboardType="phone-pad"
          />

          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={registerMutation.isPending}
            fullWidth
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Button
              title="Log In"
              variant="outline"
              onPress={() => navigation.navigate('Login')}
              fullWidth
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing(3),
  },
  title: {
    ...typography.h1,
    marginBottom: spacing(1),
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  form: {
    marginTop: spacing(2),
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing(2),
  },
  footer: {
    marginTop: spacing(3),
    marginBottom: spacing(4),
    alignItems: 'center',
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing(1),
  },
});
