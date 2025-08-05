
"use client";

import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import * as React from 'react';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { dailyLogSchema } from '@/lib/schema';
import { useIsMobile } from '@/hooks/use-mobile';
import { Label } from './ui/label';

interface DataFormProps {
  form: UseFormReturn<z.infer<typeof dailyLogSchema>>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}

const formFieldsConfig = {
    aguaCruda: [
        { name: "aguaCruda_caudal", label: "Caudal" },
        { name: "aguaCruda_turbidez", label: "Turbidez" },
        { name: "aguaCruda_pH", label: "pH" },
        { name: "aguaCruda_temperatura", label: "Temperatura" },
    ],
    aguaCAF: [
        { name: "aguaCAF_turbidez", label: "Turbidez" },
        { name: "aguaCAF_pH", label: "pH" },
        { name: "aguaCAF_cloro", label: "Cloro" },
    ],
    dosificacion_pac: [
        { name: "dosificacion_pac_ml_seg", label: "ml/seg" },
        { name: "dosificacion_pac_ppm", label: "ppm" },
    ],
} as const;

const TABS = [
  { value: "agua", label: "Agua" },
  { value: "bombas", label: "Bombas" },
  { value: "modulos", label: "Módulos" },
  { value: "observaciones", label: "Obs." },
];

export function DataForm({ form, onSubmit, children }: DataFormProps) {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = React.useState(TABS[0].value);

  const renderContent = () => (
    <>
      <div className={activeTab === 'agua' ? 'space-y-6' : 'hidden'}>
        <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
        <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
        <FormSection title="Dosificación PAC" fields={formFieldsConfig.dosificacion_pac} form={form} />
      </div>
      <div className={activeTab === 'bombas' ? 'space-y-6' : 'hidden'}>
          <Card>
            <CardHeader>
                <CardTitle>EBAC</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField control={form.control} name="ebac_b1" render={({ field }) => (
                    <FormItem><FormLabel>B1 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B1" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="ebac_b2" render={({ field }) => (
                    <FormItem><FormLabel>B2 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B2" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="ebac_b3" render={({ field }) => (
                    <FormItem><FormLabel>B3 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B3" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>EBAP</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="ebap_b1" render={({ field }) => (
                    <FormItem><FormLabel>B1 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B1" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="ebap_b4" render={({ field }) => (
                    <FormItem><FormLabel>B4 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B4" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </CardContent>
          </Card>
      </div>
      <div className={activeTab === 'modulos' ? 'space-y-6' : 'hidden'}>
        <ModuleSection title="Módulo A" prefix="moduloA" form={form} />
        <ModuleSection title="Módulo B" prefix="moduloB" form={form} />
      </div>
      <div className={activeTab === 'observaciones' ? '' : 'hidden'}>
        <Card className="mt-6">
            <CardHeader><CardTitle>Observaciones</CardTitle></CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="observaciones"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Observaciones Generales</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Añada cualquier observación relevante del día..."
                            className="resize-y min-h-[100px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>
      </div>
    </>
  );

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-8">
        {isMobile ? (
          <div className="space-y-2">
            <Label>Sección del Formulario</Label>
            <Select onValueChange={setActiveTab} value={activeTab}>
                <SelectTrigger>
                    <SelectValue placeholder="Seleccione una sección" />
                </SelectTrigger>
                <SelectContent>
                    {TABS.map(tab => (
                        <SelectItem key={tab.value} value={tab.value}>{tab.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <div className="mt-4">{renderContent()}</div>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                  {TABS.map(tab => (
                      <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
                  ))}
              </TabsList>
              <TabsContent value="agua" className="space-y-6 mt-6">
                 <FormSection title="Agua Cruda" fields={formFieldsConfig.aguaCruda} form={form} />
                 <FormSection title="Agua CAF" fields={formFieldsConfig.aguaCAF} form={form} />
                 <FormSection title="Dosificación PAC" fields={formFieldsConfig.dosificacion_pac} form={form} />
              </TabsContent>
              <TabsContent value="bombas" className="space-y-6 mt-6">
                 <Card>
                    <CardHeader><CardTitle>EBAC</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FormField control={form.control} name="ebac_b1" render={({ field }) => (
                            <FormItem><FormLabel>B1 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B1" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="ebac_b2" render={({ field }) => (
                            <FormItem><FormLabel>B2 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B2" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="ebac_b3" render={({ field }) => (
                            <FormItem><FormLabel>B3 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B3" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                 </Card>
                 <Card>
                    <CardHeader><CardTitle>EBAP</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <FormField control={form.control} name="ebap_b1" render={({ field }) => (
                            <FormItem><FormLabel>B1 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B1" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="ebap_b4" render={({ field }) => (
                            <FormItem><FormLabel>B4 (m3/h)</FormLabel><FormControl><Input type="text" placeholder="Valor para B4" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </CardContent>
                 </Card>
              </TabsContent>
              <TabsContent value="modulos" className="space-y-6 mt-6">
                  <ModuleSection title="Módulo A" prefix="moduloA" form={form} />
                  <ModuleSection title="Módulo B" prefix="moduloB" form={form} />
              </TabsContent>
              <TabsContent value="observaciones">
                <Card className="mt-6">
                    <CardHeader><CardTitle>Observaciones</CardTitle></CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="observaciones"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Observaciones Generales</FormLabel>
                                <FormControl>
                                    <Textarea
                                    placeholder="Añada cualquier observación relevante del día..."
                                    className="resize-y min-h-[100px]"
                                    {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
              </TabsContent>
          </Tabs>
        )}
        {children}
      </form>
    </Form>
  );
}

function FormSection({ title, fields, form }: { title: string, fields: readonly {name: any, label: string}[], form: UseFormReturn<any> }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {fields.map((f) => (
                    <FormField
                        key={f.name}
                        control={form.control}
                        name={f.name}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{f.label}</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder={`Valor para ${f.label}`} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                ))}
            </CardContent>
        </Card>
    );
}

function ModuleSection({ title, prefix, form }: { title: string, prefix: "moduloA" | "moduloB", form: UseFormReturn<any> }) {
    return (
        <Card>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {['1', '2', '3', '4'].map(num => (
                     <FormField
                        key={`${prefix}_${num}`}
                        control={form.control}
                        name={`${prefix}_${num}` as const}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Codificación {num}</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder={`Cód. ${num}`} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                ))}
            </CardContent>
        </Card>
    );
}
