'use client';

import { ProtectedPage } from '@/components/layout/protected-page';
import { Card } from '@/components/ui/card';
import { BarChart, Bar, CartesianGrid, Line, LineChart, PieChart, Pie, Tooltip, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const sales = [
  { day: 'Mon', value: 1200 },
  { day: 'Tue', value: 1480 },
  { day: 'Wed', value: 1330 },
  { day: 'Thu', value: 1700 },
  { day: 'Fri', value: 2100 }
];

const branches = [
  { name: 'A', sales: 14000 },
  { name: 'B', sales: 11500 },
  { name: 'C', sales: 9000 }
];

const expenses = [
  { name: 'Utilities', value: 36 },
  { name: 'Salaries', value: 44 },
  { name: 'Rent', value: 20 }
];

export default function DashboardPage() {
  return (
    <ProtectedPage page="dashboard">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h3 className="mb-4 font-medium">Daily Sales Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line dataKey="value" stroke="hsl(var(--primary))" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="mb-4 font-medium">Expense Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expenses} dataKey="value" nameKey="name" outerRadius={90} fill="hsl(var(--accent))" />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="md:col-span-2 xl:col-span-3">
          <h3 className="mb-4 font-medium">Branch Comparison</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branches}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </ProtectedPage>
  );
}
