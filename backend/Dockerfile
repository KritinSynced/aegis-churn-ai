# Use lightweight Python base image
FROM python:3.10-slim

# Set working directory inside container
WORKDIR /app

# Install system dependencies if needed
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements file
COPY requirements.txt .

# Install Python packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source files
COPY . .

# Expose port (default 8000, but can be overridden by environment variable)
EXPOSE 8000

# Start server using uvicorn (Render/Railway sets PORT variable, which we default to 8000)
CMD sh -c "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"
