const API_BASE = 'https://api.meshy.ai';

export async function createTextTo3D(apiKey, prompt, options = {}) {
  const response = await fetch(`${API_BASE}/openapi/v2/text-to-3d`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mode: 'preview',
      prompt,
      art_style: options.artStyle || 'realistic',
      should_remesh: true,
      ...options,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `API error: ${response.status}`);
  }

  return response.json();
}

export async function createImageTo3D(apiKey, imageUrl) {
  const response = await fetch(`${API_BASE}/openapi/v1/image-to-3d`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      image_url: imageUrl,
      should_remesh: true,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `API error: ${response.status}`);
  }

  return response.json();
}

export async function getTaskStatus(apiKey, taskId) {
  const response = await fetch(`${API_BASE}/openapi/v2/text-to-3d/${taskId}`, {
    headers: {
      'Authorization': `Bearer ${apiKey}`,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `API error: ${response.status}`);
  }

  return response.json();
}

export async function pollTaskUntilComplete(apiKey, taskId, onProgress) {
  const maxAttempts = 120;
  let attempts = 0;

  while (attempts < maxAttempts) {
    const task = await getTaskStatus(apiKey, taskId);

    if (onProgress) {
      onProgress(task);
    }

    if (task.status === 'SUCCEEDED') {
      return task;
    }

    if (task.status === 'FAILED' || task.status === 'EXPIRED') {
      throw new Error(`Task ${task.status}: ${task.task_error?.message || 'Unknown error'}`);
    }

    await new Promise(resolve => setTimeout(resolve, 3000));
    attempts++;
  }

  throw new Error('Task timed out');
}
