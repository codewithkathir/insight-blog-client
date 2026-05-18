'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { PageLoader } from '@/components/shared/loader';
import { settingsService } from '@/services/settings.service';
import { handleApiError } from '@/utils/error-handler';
import { toast } from 'sonner';

const SETTING_KEYS = [
  { key: 'site_name', label: 'Site Name' },
  { key: 'site_logo', label: 'Site Logo URL' },
  { key: 'seo_title', label: 'SEO Title' },
  { key: 'seo_description', label: 'SEO Description' },
  { key: 'seo_keywords', label: 'SEO Keywords' },
];

export function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsService
      .getAll()
      .then((res) => {
        if (res.data.data) setSettings(res.data.data);
      })
      .catch(handleApiError)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingsService.update(
        SETTING_KEYS.map(({ key }) => ({ key, value: settings[key] || '' }))
      );
      toast.success('Settings saved');
    } catch (e) {
      handleApiError(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <AdminLayout title="Settings"><PageLoader /></AdminLayout>;

  return (
    <AdminLayout title="Settings">
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Site Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {SETTING_KEYS.map(({ key, label }) => (
            <div key={key}>
              <Label>{label}</Label>
              <Input
                className="mt-1"
                value={settings[key] || ''}
                onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
              />
            </div>
          ))}
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
